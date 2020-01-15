import {api} from "./client.ts";
import {Account, GenericDataResponse, IdParam, User, StripeConnectAccountsResponse} from "../types.ts";

interface CreateAccountRequest {
    first_name: string;
    last_name: string;
    email: string;
    password?: string;
}

