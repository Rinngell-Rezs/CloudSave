import {
    Chat, Devices, Faq,
    General, Hardware, Levels,
    Locations, Profile, Suscription,
    Users
} from "."
import { FileProvider } from "../../../../hooks"


export const Forms = ({ form }) => {
    return (
        <>{
            form === 'profile' ?
                <Profile />
                : form === 'general' ?
                    <General />
                    : form === 'users' ?
                        <Users />
                        : form === 'devices' ?
                            <FileProvider>
                                <Devices />
                            </FileProvider>
                            : form === 'hardware' ?
                                <FileProvider>
                                    <Hardware />
                                </FileProvider>
                                : form === 'levels' ?
                                    <Levels />
                                    : form === 'locations' ?
                                        <Locations />
                                        : form === 'suscription' ?
                                            <Suscription />
                                            : form === 'faq' ?
                                                <Faq />
                                                : form === 'chat' ?
                                                    <Chat />
                                                    :
                                                    <div>?</div>
        }</>
    )
}
