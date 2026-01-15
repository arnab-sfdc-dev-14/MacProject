import { LightningElement,api,wire,track } from 'lwc';
import getAccountData from '@salesforce/apex/PP_AccountDatatableController.getAccountData';
import sendManualEmailReminder from '@salesforce/apex/PP_AccountDatatableController.sendManualEmailReminder';

const COLUMNS = [{label:'Account Name',fieldName:'Name',type:'text'},
                 {label:'Phone',fieldName:'Phone',type:'phone'},
                 {label:'Email',fieldName:'Email__c',type:'email'},
                 {label:'Product Name',fieldName:'Product_Name__c',type:'text'},
                 {label:'Attached Date',fieldName:'Product_Attached_Date__c',type:'date'},
                 {label:'Activated Date',fieldName:'Product_Activation_Date__c',type:'date'},
                 {
                        label: 'Action',
                        type: 'button-icon',
                        initialWidth: 75, 
                        typeAttributes: {
                            iconName: 'utility:email',      // The email icon
                            name: 'send_email',             // Action name to identify in JS
                            title: 'Send email reminder',   // Text shown on hover
                            variant: 'border-filled',       // Makes it look like a button (square with border)
                            alternativeText: 'Send email reminder', // Accessibility text
                            disabled: { fieldName: 'isProductActivated__c' }
                        }}
];

export default class PpAccountAgentView extends LightningElement {

    //c
    @track accountData=[];
    @track masterData=[];
    reportCols = COLUMNS;
    isProductActivated ;

    @wire(getAccountData)
    wiredAccounts({data,error}){
        if(data){
            this.accountData = data;
            this.masterData = data;
            //this.isProductActivated = data.
            console.log('Data --> ' ,JSON.stringify(data));
        }else{
            console.log('Error in wire -->. ' ,error);
        }
    }

    handleRowAction(event){

        const actionName = event.detail.action.name;
        const row = event.detail.row;
        const rowId = event.detail.row.Id;

        if(actionName === 'send_email'){
            this.handleEmailSend(row);
        }
    }

    handleEmailSend(row){
        console.log('Email button clicked')
        // send the email.
        sendManualEmailReminder({recordId:row.Id,productName:row.Product_Name__c,emailId:row.Email__c})
        .then((result=>{
            console.log('Email Send Result - ' ,JSON.stringify(result));
        })).catch((error=>{
            console.log('Email Send Error - ' ,JSON.stringify(error));
        }));
    }


}