import { Row, TextBlock } from "../../../../utils/style_components";
import { useAuth } from "../../../../hooks";


const UserBanner = () => {
    const auth = useAuth()
    return (
        <Row style={{ justifyContent: 'left' }}>
            <TextBlock width="max-content" round={true} style={{ width: '5vw', maxWidth: '9vw', fontSize: '1.6vw' }}>{
                auth.user ?
                    auth.user.username.slice(0, 2).toUpperCase()
                    :
                    "..."
            }</TextBlock>
            <div width="1vw" />
            <TextBlock width="1fr" className="m-0 fw-bold fs-4" style={{ justifyContent: 'left' }}>{
                auth.user ?
                    auth.user.username
                    :
                    "..."
            }</TextBlock>
        </Row>
    )
};

export { UserBanner };
