import { LightningElement,api,wire } from 'lwc';
import { getRecord } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';
import ppValidatePhoneModal from 'c/ppValidatePhoneModal';

//Apex Callouts
import updateAccountPhoneValidation from '@salesforce/apex/PP_AccountCreateController.updateAccountPhoneValidation';

// import only fields you NEED for UI logic
import NAME_FIELD from '@salesforce/schema/Account.Name';
import EMAIL_FIELD from '@salesforce/schema/Account.Email__c';
import PHONE_FIELD from '@salesforce/schema/Account.Phone';
import PHONE_VERIFIED_FIELD from '@salesforce/schema/Account.isPhoneValidated__c';

const FIELDS = [NAME_FIELD,EMAIL_FIELD,PHONE_VERIFIED_FIELD,PHONE_FIELD];

export default class PpEditAccount extends NavigationMixin(LightningElement) {

@api recordId;
isUpdateAllowed;
isPhoneValidated;
phoneValue;
openValidateModal;

@wire(getRecord,{recordId:'$recordId',fields: FIELDS})
wiredAccounts({data,error}){
if(data){
    console.log('Data ==> ' , JSON.stringify(data));
    this.isPhoneValidated = data.fields.isPhoneValidated__c.value;
    this.isUpdateAllowed = !this.isPhoneValidated;
    this.phoneValue = data.fields.Phone.value;
    
}else {
    console.log('Error ==> ' , JSON.stringify(error));
}
}
handleValidate(event){
    //this.openValidateModal = true;
    ppValidatePhoneModal.open({
        size:'small',
        recordId:this.recordId,
        phoneNumber:this.phoneValue
    });
    this.navigateToRecord();
    }

handleUpdateAccount(){
    updateAccountPhoneValidation({recordId:this.recordId})
    .then((result)=>{
        this.message = 'Account Updated Successfully !!';
        this.successToast();
        this.navigateToRecord();
    }).catch((error)=>{
        console.error('Error in Update - ' , error);
        this.message = 'Somethig went wrong, Account not updated! Contact Administrator or Try again later!';
        this.errorToast();
    });
}

navigateToRecord(){
this[NavigationMixin.Navigate]({
        type: 'standard__recordPage',
        attributes: {
            recordId: this.recordId,
            objectApiName: 'Account',
            actionName: 'view'
        }
    });

    }

    successToast(){
        const sEv = new ShowToastEvent({
            title:'Success!!',
            message:this.message,
            variant:'success',
            mode:'dissmissable'
        });
        this.dispatchEvent(sEv);
    }

     errorToast(){
        const sEv = new ShowToastEvent({
            title:'Error!!',
            message:this.message,
            variant:'error',
            mode:'dissmissable'
        });
        this.dispatchEvent(sEv);
    }
}