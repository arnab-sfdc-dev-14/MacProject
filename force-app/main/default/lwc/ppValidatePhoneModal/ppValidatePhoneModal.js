import { LightningElement , api} from 'lwc';
import LightningModal from 'lightning/modal';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';


import updateAccountPhoneValidation from '@salesforce/apex/PP_AccountCreateController.updateAccountPhoneValidation';
import validateCallout from '@salesforce/apex/PP_ValidateAccountPhoneAPI.validateCallout';

export default class PpValidatePhoneModal extends LightningModal {
    @api phoneNumber;
    @api recordId;
    otpValue;
    message='';
    getOTPBtn;
    isOTPFetched=true;

    handleValidation(){
        validateCallout()
        .then((result)=>{
            console.log('Result ==> ' , JSON.stringify(result));
            this.otpValue = result;
            this.getOTPBtn = true;
            this.isOTPFetched = false;
            this.message = 'OTP Fetched Successfully, please check the screen below';
            this.successToast();
        }).catch((error)=>{
            this.message = 'Error in Fetching OTP, Contact Admin !';
            this.errorToast();
            console.error('Error in callout ==> ' ,JSON.stringify(error));
            this.getOTPBtn = false;
            this.isOTPFetched = true;
        });
    }

    handleUpdateVerificationStatus(){
        updateAccountPhoneValidation({recordId:this.recordId})
        .then((result)=>{
            console.log('Result -  ' ,JSON.stringify(result));
            //getRecordNotifyChange([{ recordId: this.recordId }]);
            //this.isOTPFetched = true;
            this.message = 'Account updated Successfully, please check the screen below';
            this.successToast();
            this.close();
        }).catch((error)=>{
            console.error('Error - ' ,JSON.stringify(error));
            this.message = 'Error in Account Update, Contact Admin !';
            this.errorToast();
        });
    }

    successToast(){
        const success = new ShowToastEvent({
            title:'Success',
            message:this.message,
            variant:'success',
            mode:'dissmissable'
        });
        this.dispatchEvent(success);
    }

    errorToast(){
        const errorE = new ShowToastEvent({
            title:'Error!',
            message:this.message,
            variant:'error',
            mode:'dissmissable'
        });
        this.dispatchEvent(errorE);
    }
  

}