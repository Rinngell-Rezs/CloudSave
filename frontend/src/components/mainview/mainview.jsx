import { Row } from "../../utils/style_components";
import { FileProvider, useAuth, useContentManager } from "../../hooks";
import { Upload } from "../upload/upload";
import { MyFiles } from "../myfiles/myfiles";

export const MainView = () => {
    const { content } = useContentManager();
    const auth = useAuth();

    return (
        <Row className="p-4" style={{ height: "30vh" }}>
            <div width="10vw" />
            <div width="1fr">{
                content === 'My Files' ?
                    <FileProvider selector="user-files">
                        <MyFiles />
                    </FileProvider>
                    : content === 'Shared with me' ?
                        <FileProvider url={auth?.globalUrl?.href}>
                            <div>Shared with me</div>
                        </FileProvider>
                        : content === 'upload' ?
                            <Upload />
                            : <div></div>

            }</div>
            <div width="10vw" />
        </Row>
    )
}