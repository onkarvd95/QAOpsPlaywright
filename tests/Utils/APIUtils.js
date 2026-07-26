
class APIUtils {
    
    constructor(apiContext, credentials) {
        this.apiContext = apiContext;
        this.credentials = credentials;
    }

    async getToken() {

        const loginResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login",{data:this.credentials});
        //await expect(loginResponse.ok()).toBeTruthy(); -- assertion cannot be in page object as its test method
        const loginResponseJSON = await loginResponse.json();
        const tokenValue = loginResponseJSON.token;
        console.log(tokenValue);
        return tokenValue;
    }

    async createOrder(placeOrderPlayload) {
        let desiredApiResponse = {};
        desiredApiResponse.tokenValue = await this.getToken();

         const orderResponse = await this.apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
                {data:placeOrderPlayload,
                headers:{
                    'authorization': desiredApiResponse.tokenValue,
                    'content-type':'application/json',
                }
        
                });
        
            const orderResponseJson = await orderResponse.json();
            console.log(orderResponseJson);
            desiredApiResponse.apiOrderId = orderResponseJson.orders[0];
            console.log(desiredApiResponse.apiOrderId);
            console.log(desiredApiResponse);;
            return desiredApiResponse;
    }

}

module.exports = {APIUtils};