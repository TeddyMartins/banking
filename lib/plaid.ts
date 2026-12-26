import { Configuration, PlaidApi, PlaidEnvironments } from "plaid/legacy";

// creates a Plaid API client configured for the sandbox environment to call withing the server actions
const config = new Configuration({
    basePath: PlaidEnvironments.sandbox,
    baseOptions: {
        headers: {
            "PLAID-CLIENT-ID": process.env.PLAID_CLIENT_ID,
            "PLAID-SECRET": process.env.PLAID_SECRET,
        }
    }
});

export const plaidClient = new PlaidApi(config);
