import { getCustomer } from "@/lib/queries/getCustomer";
import { BackButton } from "@/components/BackButton";
import * as Sentry from "@sentry/nextjs"
import CustomerForm from "@/app/(rs)/customers/form/CustomerForm";
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server";

export async function generateMetadata({ searchParams }: { searchParams: Promise<{ [key: string]: string }> }) {
    const { customerId } = await searchParams

    if (!customerId) return { title: "New Customer" }

    return { title: `Edit Customer #${customerId}` }
}

export default async function CustomerFormPage({ searchParams }: { searchParams: Promise<{ [key: string]: string }> }) {
    try {

        const { getPermission } = getKindeServerSession()
        const managerPermission = await getPermission("manager")
        const isManager = managerPermission?.isGranted

        const { customerId } = await searchParams

        if (customerId) {
            const customer = await getCustomer(parseInt(customerId))

            if (!customer) {
                return (
                    <>
                        <h2 className="text-2xl mb-2">Customer ID #{customerId} not found</h2>

                        <BackButton title="Go Back" variant="default" />
                    </>
                )
            }

            return <CustomerForm key={customer.id}isManager={isManager} customer={customer} />
        } else {
            return <CustomerForm  key={customerId} isManager={isManager}/>
        }
    } catch (err) {
        if (err instanceof Error) {
            Sentry.captureException(err)
            throw err
        }
    }
}