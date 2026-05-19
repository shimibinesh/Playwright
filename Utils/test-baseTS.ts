import _baseTest from "@playwright/test";
interface TestDataForOrder{
            username:string;
            password:string;
            productname:string;
}
export const customtest=_baseTest.extend<{testDataForOrder:TestDataForOrder}>(
    {
        testDataForOrder:{    //fixtures
            username:"standard_user",
            password:"secret_sauce",
            productname:"Sauce Labs Backpack"
        }
    }
)
