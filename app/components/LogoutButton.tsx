import {usePuterStore} from "~/lib/puter";

const LogoutButton = () => {
    const {auth} = usePuterStore()

    return (
        <button type="button" className="primary-button w-fit" onClick={() => auth.signOut()}>
            Logout
        </button>
    )
}

export default LogoutButton