import { LightningElement,wire,api } from 'lwc';
import {getRecord} from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation'; 
//FIELDS IMPORT
import EMAIL_FIELD from '@salesforce/schema/Account.Email__c';
import PRODUCT_FIELD from '@salesforce/schema/Account.Product_Name__c';
import PRODUCT_ACTIVATED from '@salesforce/schema/Account.isProductActivated__c';

//APEX Callouts
import attachProduct from '@salesforce/apex/PP_AccountCreateController.updateAccountWithProductAttach';
import activateProductInAccount from '@salesforce/apex/PP_AccountCreateController.activateProductInAccount';


const FIELDS = [EMAIL_FIELD,PRODUCT_FIELD,PRODUCT_ACTIVATED];

export default class PpActivateProduct extends NavigationMixin(LightningElement) {

    @api recordId;
    emailVal = '';
    productVal='';
    selectedValue='';
    isProductAttached;
    isProductActivated;


    productOptions = [{label:'Product 1',value:'Product 1'},
                        {label:'Product 2',value:'Product 2'},
                        {label:'Product 3',value:'Product 3'}];

    @wire(getRecord,{recordId:'$recordId',fields:FIELDS})
    accounts({data,error}){
    if(data){
        this.emailVal = data.fields.Email__c.value;
        this.productVal = data.fields.Product_Name__c.value;
        this.isProductAttached = this.productVal != null ? true : false;
        this.isProductActivated = data.fields.isProductActivated__c.value;
        console.log('this.emailVal@@; ' ,this.emailVal)
        console.log('this.productVal@@; ' ,this.productVal)
        console.log('this.isProductAttached@@; ' ,this.isProductAttached)
        console.log('this.isProductActivated@@; ' ,this.isProductActivated)
        console.log('data S @@; ' ,JSON.stringify(data))
        }
    else{
        console.log('Error in fetching email -- ' ,error);
        }   
    }   

    handleProductSelect(event){
        this.selectedValue = event.detail.value;
    }

    handleProductAttachment(){
        attachProduct({recordId:this.recordId,productName:this.selectedValue})
        .then((result=>{
            console.log('Result => ' ,JSON.stringify(result));
            const succEvt = new ShowToastEvent({
                title:'Success',
                message:'Product Attched to Account',
                variant:'success',
                mode:'dissmissable'
            });
            this.dispatchEvent(succEvt);

            this.navigateToRecord();
        })).catch((error=>{
            console.log('Error => ' ,JSON.stringify(error));
            const errEvt = new ShowToastEvent({
                title:'Error',
                message:'Product Attched Failed,Contact Admin',
                variant:'error',
                mode:'dissmissable'
            });
            this.dispatchEvent(errEvt);
            this.navigateToRecord();
        }));
    }

handleProductActivation(){
    activateProductInAccount({recordId:this.recordId,productName:this.productVal})
    .then((result=>{
            console.log('Result Activation=> ' ,JSON.stringify(result));
            const succEvt = new ShowToastEvent({
                title:'Success',
                message:'Product Activated',
                variant:'success',
                mode:'dissmissable'
            });
            this.dispatchEvent(succEvt);

            this.navigateToRecord();
        })).catch((error=>{
            console.log('Error in Activation=> ' ,JSON.stringify(error));
            const errEvt = new ShowToastEvent({
                title:'Error',
                message:'Product Activation Failed,Contact Admin',
                variant:'error',
                mode:'dissmissable'
            });
            this.dispatchEvent(errEvt);
            this.navigateToRecord();
        }));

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

}