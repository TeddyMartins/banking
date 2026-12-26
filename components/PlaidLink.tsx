import React, { useCallback, useEffect, useState } from 'react'
import { usePlaidLink } from 'react-plaid-link'
import { Button } from './ui/button'
import { PlaidLinkOnSuccess, PlaidLinkOptions } from 'react-plaid-link'
import { useRouter } from "next/navigation"
import { createLinkToken, exchangePublicToken } from '@/lib/actions/movement'

const PlaidLink = ({ user, variant }: PlaidLinkProps) => {
    const [token, setTokken] = useState('')
    const router = useRouter()

    useEffect(() => {
        const getLinkToken = async () => {
            const data =await createLinkToken(user)

            setTokken(data?.linkToken)
        }

        getLinkToken()
    }, [user]);

    // onSuccess callback for Plaid Link
    const onSuccess = useCallback<PlaidLinkOnSuccess>(async (public_tokenring) => {
        await exchangePublicToken({
            publicToken: public_tokenring, 
            user
        })

        // after linking the bank account successfully, take the user to the home page
        router.push('/')

    }, [user])

    const config: PlaidLinkOptions = {
        token,
        onSuccess
    }

    const { open, ready } = usePlaidLink(config)

    return (
        <>  
            {variant === 'primary' ? (
                <Button
                onClick={() => open()}
                // Disable the button until Plaid Link is fully initialized and ready to open
                disabled={!ready}

                // onClick={() => open()}
                className="plaidlink-primary">
                    Connect bank
                </Button>
            ): variant === 'ghost' ? (
                <Button variant="ghost">
                    Connect bank
                </Button>
            ): (
                <Button variant="outline">
                    Connect bank
                </Button>
            )}
        </>
    )
}

export default PlaidLink