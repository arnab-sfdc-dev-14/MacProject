public with sharing class PP_AccountCreateController {
    
    @AuraEnabled
    public static Boolean checkAccountDuplicate(String name, String email){
        List<Account> accList = [SELECT Id FROM Account WHERE Name =: name AND Email__c =: email];
        Boolean isPresent = accList.size() > 0 ? True : False;

        return isPresent;
        
    }

    @AuraEnabled
    public static void updateAccountPhoneValidation(String recordId){

        List<Account> accList = [SELECT Id,isPhoneValidated__c FROM Account WHERE Id =: recordId LIMIT 1];
            Account acc = new Account();
            acc.isPhoneValidated__c = true;
            acc.Id = accList[0].Id;
        update acc;

    }

    @AuraEnabled
    public static void updateAccountWithProductAttach(String recordId,String productName){
        Account acc = new Account();
        acc.Product_Name__c = productName;
        acc.Product_Attached_Date__c = Date.Today();
        acc.Id = recordId;
        update acc;
    }

    @AuraEnabled
    public static void activateProductInAccount(String recordId,String productName){
        System.debug(' recordId@@: ' +recordId);
        System.debug(' productName@@: ' +productName);
        Account acc = [SELECT Id,Product_Activation_Date__c,isProductActivated__c FROM Account WHERE Id=:recordId AND Product_Name__c =:productName LIMIT 1];
        System.debug(' acc@@: ' +acc);
        acc.Product_Activation_Date__c = Date.Today();
        acc.isProductActivated__c = true;
        acc.Id = recordId;
        update acc;
    }
}