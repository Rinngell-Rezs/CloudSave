import { Button } from "react-bootstrap"
import { Col, Row, Icon, SlideInPanel, TextBlock } from "../../../../../../../utils/style_components"


export const PlanDetails = ({ details, setDetails }) => {

    return (
        <SlideInPanel data={details} style={{ left: '31rem' }}>{
            details &&
            <Row width="100%" style={{ gridTemplateColumns: '100%' }}>
                <Col id="breadcrumbs">
                    <Row className='w-100'>
                        <Col width="max-content">
                            <Button onClick={() => setDetails(false)} className="border-0 bg-transparent text-black">
                                <TextBlock className='fs-3 fw-bolder'>
                                    <Icon>chevron_backward</Icon>
                                    Suscripcion
                                </TextBlock>
                            </Button>
                        </Col>
                        <Col width="1fr" />

                    </Row>
                </Col>
                <Col id="name" className='my-1'>
                    <TextBlock style={{
                        fontSize: '1.5vw',
                        justifyContent: 'start',
                        margin: '2vh 1.5vw'
                    }}>Tipos de planes</TextBlock>
                </Col>

                <Col id='content'>
                    <Row style={{ gridTemplateColumns: 'repeat(5,1fr)' }}>
                        <Col as={Row} className='border-round py-3 mx-4' role='button' style={{
                            gridTemplateColumns: '100%',
                            border: '1px #4A84EF solid',
                            color: '#4A84EF'
                        }}>
                            <TextBlock>Local</TextBlock>
                            <TextBlock>$XX.XX</TextBlock>
                            <TextBlock>1 Hub</TextBlock>
                        </Col>
                        <Col as={Row} className='border-round py-3 mx-4' role='button' style={{
                            gridTemplateColumns: '100%',
                            border: '1px #4A84EF solid',
                            color: '#4A84EF'
                        }}>
                            <TextBlock>Comercial</TextBlock>
                            <TextBlock>$XX.XX</TextBlock>
                            <TextBlock>Hasta 10 Hubs</TextBlock>
                        </Col>
                        <Col as={Row} className='border-round py-3 mx-4' role='button' style={{
                            gridTemplateColumns: '100%',
                            border: '1px #4A84EF solid',
                            color: '#4A84EF'
                        }}>
                            <TextBlock>Grupo Empresarial</TextBlock>
                            <TextBlock>$XX.XX</TextBlock>
                            <TextBlock>Hasta 50 Hubs</TextBlock>
                        </Col>
                        <Col as={Row} className='border-round py-3 mx-4' role='button' style={{
                            gridTemplateColumns: '100%',
                            border: '1px #4A84EF solid',
                            color: '#4A84EF'
                        }}>
                            <TextBlock>Corporativo</TextBlock>
                            <TextBlock>$XX.XX</TextBlock>
                            <TextBlock>Hubs ilimitados</TextBlock>
                        </Col>
                        <Col as={Row} className='border-round py-3 mx-4' role='button' style={{
                            gridTemplateColumns: '100%',
                            border: '1px #4A84EF solid',
                            color: '#4A84EF'
                        }}>
                            <TextBlock>Externo</TextBlock>
                            <TextBlock>$XX.XX</TextBlock>
                            <TextBlock>Acceso a API</TextBlock>
                        </Col>
                    </Row>
                    <hr />
                    <Row style={{ gridTemplateColumns: 'repeat(5,1fr)' }}>
                        <Col as={Row} className='border-round py-3 mx-4' role='button' style={{
                            gridTemplateColumns: '100%',
                            border: '1px #4A84EF solid',
                            color: '#4A84EF'
                        }}>
                            <TextBlock>Externo</TextBlock>
                            <TextBlock>$XX.XX</TextBlock>
                            <TextBlock>Acceso a API</TextBlock>
                        </Col>
                    </Row>
                </Col>
                <Col as={Row}>
                    <Col width='1fr' />
                    <Col>
                        <Button className="px-5">
                            Guardar
                        </Button>
                    </Col>
                </Col>
            </Row>
        }</SlideInPanel>
    )
}