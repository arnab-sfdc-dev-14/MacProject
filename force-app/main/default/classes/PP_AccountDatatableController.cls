public with sharing class PP_AccountDatatableController {
    
@AuraEnabled(cacheable=true)
public static List<Account> getAccountData(){
    List<Account> accList = [SELECT Id,Name,Type,Email__c,Phone,Product_Activation_Date__c,Product_Name__c,isProductActivated__c,
                                    Product_Attached_Date__c
                             FROM Account 
                             WHERE OwnerId =: UserInfo.getUserId()
                             ORDER BY LastmodifiedDate DESC];

    return accList;
}

@AuraEnabled
public static void sendManualEmailReminder(String recordId,String productName,String emailId){
    System.debug('recordId@@: ' +recordId);
    System.debug('productName@@: ' +productName);
    System.debug('emailId@@: ' +emailId);
    OrgWideEmailAddress owea = [SELECT Id FROM OrgWideEmailAddress LIMIT 1];
     List<Messaging.SingleEmailMessage> emailsToSend = new List<Messaging.SingleEmailMessage>();
        Messaging.SingleEmailMessage email = new Messaging.SingleEmailMessage();
        email.setToAddresses(new List<String>{emailId});
        email.setOrgWideEmailAddressId(owea.Id);
        email.setSaveAsActivity(false);
        email.setSubject('Product Activation Reminder');
        email.setPlainTextBody('Dear Customer,\n\n' +
                'Your product "' + productName +
                '" has not been activated for more than 7 days.\n' +
                'Please activate it at the earliest.\n\n' +
                'Thank you.'
            );
        emailsToSend.add(email);
         if(emailsToSend.isEmpty()) return;
         else {
             Messaging.sendEmail(emailsToSend);
         }




}

}