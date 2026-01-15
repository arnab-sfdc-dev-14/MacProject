global class PP_ProductActivationRemiderBatch implements Database.Batchable<SObject> {

    global Database.QueryLocator start(Database.BatchableContext bc){
        //Fetch the products which were added more than 7 days ago but not activated
        return Database.getQueryLocator([SELECT Id,Name,Email__c,Product_Name__c,isProductActivated__c,Product_Activation_Date__c,Product_Attached_Date__c
                                         FROM Account
                                        WHERE Product_Name__c != NULL AND isProductActivated__c = false 
                                        AND Product_Attached_Date__c <= :Date.today().addDays(-7) 
                                        AND isRemiderEmailSent__c = false]
                                        );

    }

    global void execute(Database.BatchableContext bc, List<Account> scope){

        System.debug('scope@@: ' +scope);
        List<Id> emailRecipientsAccId = new List<Id>();
        List<Messaging.SingleEmailMessage> emailsToSend = new List<Messaging.SingleEmailMessage>();
        for(Account acc : scope){
            if(String.isBlank(acc.Email__c)) continue;

            Messaging.SingleEmailMessage email = new Messaging.SingleEmailMessage();
            email.setToAddresses(new List<String>{ acc.Email__c });
            email.setSubject('Product Pending for Activation');
            email.setPlainTextBody('Dear Customer,\n\n' +
                'Your product "' + acc.Product_Name__c +
                '" has not been activated for more than 7 days.\n' +
                'Please activate it at the earliest.\n\n' +
                'Thank you.'
            );
            emailsToSend.add(email);
            emailRecipientsAccId.add(acc.Id);
        }

        System.debug('emailRecipientsAccId size@@: ' +emailRecipientsAccId.size());
                System.debug('emailsToSend size@@: ' +emailsToSend.size());

        if(emailsToSend.isEmpty()) return;

        // Send emails and capture results
        Messaging.SendEmailResult[] results = Messaging.sendEmail(emailsToSend, false);
        List<Account> accToUpdate = new List<Account>();
        Set<Id> failedAccountIds = new Set<Id>();

        for(Integer i=0;i < results.size();i++){
            if(results[i].isSuccess()){
                Account acc = new Account();
                acc.isRemiderEmailSent__c = true;
                acc.Id = emailRecipientsAccId[i];
                accToUpdate.add(acc);
            }else{
                failedAccountIds.add(emailRecipientsAccId[i]);
                System.debug('Failed Record Ids = ' +failedAccountIds);
            }
        }

        if(!accToUpdate.isEmpty()){
            update accToUpdate;
        }


    }


    global void finish(Database.BatchableContext bc){
        System.debug('PP_ProductActivationRemiderBatch Finished Running!!');

    }

}