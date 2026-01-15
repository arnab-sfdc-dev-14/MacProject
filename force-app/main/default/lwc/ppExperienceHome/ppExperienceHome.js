import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';


export default class PpExperienceHome extends LightningElement {
    navigateToAccount() {
        this.navigateToPage('my-account');
    }

    navigateToProducts() {
        this.navigateToPage('my-products');
    }

    navigateToSupport() {
        this.navigateToPage('support');
    }

    navigateToPage(pageName) {
        this[NavigationMixin.Navigate]({
            type: 'comm__namedPage',
            attributes: {
                name: pageName
            }
        });
    }
}
