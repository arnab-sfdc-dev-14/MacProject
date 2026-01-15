import { LightningElement,api,wire } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import ACCOUNT from '@salesforce/schema/Account';
import checkAccountDuplicate from '@salesforce/apex/PP_AccountCreateController.checkAccountDuplicate';

export default class PpCreateAccountForm extends LightningElement {
    @api recordId;
    objectApiName = ACCOUNT;

    handleSubmit(event){
        event.preventDefault();

        var fields = event.detail.fields;
        console.log('fields : ' ,fields)
        console.log('event : ' ,event)
        console.log('detail : ' ,event.detail)

        var email = fields.Email__c;
        var name = fields.Name;

        this.checkAccountPresent(name,email,fields);
       // this.template.querySelector('lightning-record-edit-form').submit(fields);

    }

    checkAccountPresent(name,email,fields){
        checkAccountDuplicate({name:name , email:email})
        .then((result) =>{
            if(result){
                const existErrEvt = new ShowToastEvent({
                    title:'Error',
                    message:'Account with this Name and Email Already Exists!',
                    variant:'warning',
                    mode:'dismissable'
                });
                this.dispatchEvent(existErrEvt);
            }else{
                this.template.querySelector('lightning-record-edit-form').submit(fields);
            }
        }).catch((error)=>{
            console.log('Error in checking Account Duplicates: ' ,error)
        });
    }


    handleSuccess(){
        const successEvt = new ShowToastEvent ({
            title:'Success',
            message:'Account Created Successfully!',
            variant:'success',
            mode: 'dismissable'
        });
        this.dispatchEvent(successEvt);
    }

    handleError(){
        const errorEvt = new ShowToastEvent({
            title:'Error',
            message:'Something Went Wrong! Contact Administrator!',
            variant:'error',
            mode:'dismissable'
        });

        this.dispatchEvent(errorEvt);
    }

    
}