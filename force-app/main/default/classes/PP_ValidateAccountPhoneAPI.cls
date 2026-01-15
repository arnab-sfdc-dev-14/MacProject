public with sharing class PP_ValidateAccountPhoneAPI {
    
    @AuraEnabled
    public static Integer validateCallout(){
        HttpRequest req = new HttpRequest();
        HttpResponse res = new HttpResponse();
        Http http = new Http();

        String endpointBase = 'http://www.randomnumberapi.com/api/v1.0/random?min=0&max=9999&count=1';
        req.setEndpoint(endpointBase);
        req.setMethod('GET');

        try{
            res = http.send(req);

            if(res.getStatusCode() == 200){
                List<Object> numbers = (List<Object>) JSON.deserializeUntyped(res.getBody());
                Integer randomNumber = Integer.valueOf(numbers[0]);
                System.debug('randomNumber@@; ' +randomNumber);
                return randomNumber;
            }
        }catch(Exception e){
            System.debug('Error in Callout@@  ' +e.getMessage());
        }
        return null;
    }
 }