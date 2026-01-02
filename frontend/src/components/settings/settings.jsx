import { useContentManager } from "../../hooks";
import { Col, Row, VerticalLine } from "../../utils/style_components";
import { Forms, Sidebar } from "./components";


const Settings = ({ isMobile }) => {
    const { content } = useContentManager()
    const form = content?.split('/')[1]
    return (
        <Row id='settingsgrid' style={{
            height: '79vh',
            alignItems: 'start',
            gridTemplateColumns: !isMobile ? 'max-content max-content 1fr' : '100%'
        }}>
            {
                !isMobile &&
                <>
                    <Col width='max-content' style={{
                        overflowY: 'scroll',
                        scrollbarWidth: 'thin',
                        scrollbarColor: '#0000001d #00000000',
                        maxHeight: '80vh'
                    }}>
                        <Sidebar />
                    </Col>
                    <VerticalLine width='max-content' />
                </>
            }
            <Col width='1fr' style={isMobile ? { marginTop: '3vh' } : null}>
                <Forms form={form} />
            </Col>
        </Row>
    )
}

export { Settings };