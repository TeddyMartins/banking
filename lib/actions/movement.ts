'use server'

import { ID } from "node-appwrite";
import { createAdminClient, createSessionClient } from "../appwrite";
import { cookies } from "next/headers";
import { parseStringify } from "../utils";

export const signIn = async ({ email, password }: {
    email: string;
    password: string;
}) => {
    try {
        const { account } = await createAdminClient();

        // Create a session for the signed-in user
        const session = await account.createEmailPasswordSession({
            email,
            password,
        });

        // Save the session cookie to keep the user signed in
        (await cookies()).set("appwrite-session", session.secret, {
            path: "/",
            httpOnly: true,
            sameSite: "strict",
            secure: process.env.NODE_ENV === "production",
        });

        // Return a successful sign-in response
        return { success: true };

    } catch (error) {
        console.error('Error', error);
        return null;
    }
}

export const signUp = async (userData: SignUpParams) => {
    const { email, password, firstName, lastName } = userData;
    
    try {
        const { account } = await createAdminClient();

        const newUserAcount = await account.create({
            userId: ID.unique(),
            email: email,
            password: password,
            name: `${firstName} ${lastName}`
        });

        const session = await account.createEmailPasswordSession({
            email,
            password
        });

        (await cookies()).set("appwrite-session", session.secret, {
            path: "/",
            httpOnly: true,
            sameSite: "strict",
            secure: true,
        });

        return parseStringify(newUserAcount);
    } catch (error) {
        console.error('Error', error);
    }
}

export async function getLoggedInUser() {
  try {
    const { account } = await createSessionClient();
    const user = await account.get();

    return parseStringify(user);
  } catch (error) {
    return null;
  }
}

// this is used to log out the user
export const logoutAccount = async () => {
    try {
        const { account } = await createSessionClient();
        (await cookies()).delete("appwrite-session");
        await account.deleteSession('current');
    } catch (error) {
        return null;
    }
}