import { useAuth, useContentManager } from "../../../../hooks";
import { Col, Row, Icon, TextBlock } from "../../../../utils/style_components";



const Sidebar = () => {
    const auth = useAuth();
    const { setContent } = useContentManager()

    return (
        <Row className='fs-5' style={{
            gridTemplateColumns: '100%', height: '90vh',
            paddingLeft: '1vw'

        }}>
            <Col as={Row} role='button' onClick={() => setContent('settings/profile')}>
                <TextBlock round={true}>{
                    auth.user ?
                        auth.user.username.slice(0, 2).toUpperCase()
                        :
                        "..."
                }</TextBlock>
                <p className="px-4 py-2 my-2 fw-bold">{
                    auth.user ?
                        auth.user.username
                        :
                        "..."
                }</p>
            </Col>

            <hr className="solid" />

            <Col className='text-black-50 fw-bold'>
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    Configuracion
                </TextBlock>
            </Col>

            <Col role='button' onClick={() => setContent('settings/general')} className="fw-bold">
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    <Icon>settings</Icon>
                    General
                </TextBlock>
            </Col>

            <Col role='button' onClick={() => setContent('settings/users')} className="fw-bold">
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    <Icon>group</Icon>
                    Usuarios
                </TextBlock>
            </Col>

            <Col role='button' onClick={() => setContent('settings/devices')} className="fw-bold">
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    <Icon>missing_controller</Icon>
                    Dispositivos
                </TextBlock>
            </Col>

            <Col role='button' onClick={() => setContent('settings/hardware')} className="fw-bold">
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    <Icon>browse_activity</Icon>
                    Equipos
                </TextBlock>
            </Col>

            <Col role='button' onClick={() => setContent('settings/levels')} className="fw-bold">
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    <Icon>graph_2</Icon>
                    Niveles
                </TextBlock>
            </Col>

            {/**
            <Col role='button' onClick={ () => setContent('settings/locations') } className="fw-bold">
                <TextBlock style={{justifyContent: 'left', fontWeight: 'bold'}}>
                    <Icon>distance</Icon>
                    Locaciones
                </TextBlock>
            </Col>
            */}

            <Col role='button' onClick={() => setContent('settings/suscription')} className="fw-bold">
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    <Icon>credit_card</Icon>
                    Suscripcion
                </TextBlock>
            </Col>

            <hr className="solid" />
            <Col className='text-black-50 fw-bold'>
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    Ayuda
                </TextBlock>
            </Col>

            <Col role='button' onClick={() => setContent('settings/faq')} className="fw-bold">
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    <Icon>help</Icon>
                    Preguntas Frecuentes
                </TextBlock>
            </Col>

            <Col role='button' onClick={() => setContent('settings/chat')} className="fw-bold">
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    <Icon>forum</Icon>
                    Chat en vivo
                </TextBlock>
            </Col>

            <hr className="solid" />
            <Col as='button' className="fw-bold text-danger bg-white border-0" onClick={() => auth.logOut()}>
                <TextBlock style={{ justifyContent: 'left', fontWeight: 'bold' }}>
                    <Icon>logout</Icon>
                    Cerrar Sesion
                </TextBlock>
            </Col>
            <Col />
        </Row>
    )
}

export { Sidebar };
