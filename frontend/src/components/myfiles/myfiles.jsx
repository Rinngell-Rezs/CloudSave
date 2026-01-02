import { useFileContext } from "../../hooks";
import { Row, Col, Icon } from "../../utils/style_components";
import Popup from 'reactjs-popup';
import 'reactjs-popup/dist/index.css';

export const MyFiles = () => {
    const fileContext = useFileContext();
    console.log(fileContext)
    return (
        <Row className="p-4" style={{ height: "30vh" }}>
            <div width="5vw" />
            <Row width="1fr">
                {fileContext.files?.map((file, index) => (
                    <Col width="max-content" key={index} className="m-2 p-2 border border-2 border-primary rounded" style={{ minWidth: "20vw" }}>
                        <Row>
                            <div width="1fr" />
                            <Icon className="fs-1">docs</Icon>
                            <div width="1fr" />
                        </Row>
                        <Col width="max-content" className="me-2">
                            <div><strong>Name: {file.filename}</strong></div>
                            <div>Size: {file.length} bytes</div>
                            <div>Type: {file.mimetype}</div>
                        </Col>
                        <Row>
                            <div width="1fr" />
                            <Popup trigger={
                                <button style={{ border: "none", background: "none", padding: 0 }}>
                                    <Icon width="max-content" className="bi bi-file-earmark-arrow-down" size="2em" style={{ color: "black" }}>delete</Icon>
                                </button>
                            } position="right center">
                                <div>Delete</div>
                            </Popup>

                            <Popup trigger={
                                <button style={{ border: "none", background: "none", padding: 0 }}>
                                    <Icon width="max-content" className="bi bi-file-earmark-arrow-down" size="2em" style={{ color: "black" }}>download</Icon>
                                </button>
                            } position="right center">
                                <div>Dowload</div>
                            </Popup>
                            <div width="1fr" />
                        </Row>
                    </Col>
                ))}
            </Row>
            <div width="5vw" />

        </Row >
    )
}