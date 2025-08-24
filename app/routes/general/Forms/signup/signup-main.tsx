
import SignupForm from '~/components/general/SignupForm'
import { useParams } from 'react-router'


export default function SignupAccountPage() {
    const params = useParams()

    return (
        <div>
            <SignupForm params={params} />
        </div>
    )
}
