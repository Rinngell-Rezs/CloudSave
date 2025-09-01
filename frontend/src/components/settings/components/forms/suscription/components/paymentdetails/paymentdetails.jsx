import { Button } from "react-bootstrap"
import { Col, Row, Icon, SlideInPanel, TextBlock } from "../../../../../../../utils/style_components"


export const PaymentDetails = ({ details, setDetails }) => {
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
                <Col as={Row} id="logo" className='my-5 w-100'>
                    <Col width='1fr' />
                    <Col width='max-content'>
                        <Icon style={{ color: '#ECBA09', fontSize: '10vw', width: '10vw' }}>local_police</Icon>
                    </Col>
                    <Col width='1fr' />
                </Col>

                <Col as={Row} id='content' className='my-5'>
                    <Col width='1fr' />
                    <TextBlock className='mx-2 fs-1' >Administrar formas de pago</TextBlock>
                    <Col width='1fr' />
                </Col>

                {
                    [1, 2].map(
                        i => (
                            <Col as={Row} key={i} className='border border-round'>
                                <TextBlock width='max-content'>
                                    <Icon>credit_card</Icon>
                                    {`**** **** **** ${1234 * i}`}
                                </TextBlock>
                                <Col width='1fr' />
                                <Col width='max-content' role='button' className='border border-round p-2'>
                                    Actualizar
                                </Col>
                                <Col role='button' width='max-content'>
                                    <Icon style={{ color: '#0000004d' }}>more_vert</Icon>
                                </Col>
                            </Col>
                        )
                    )
                }
            </Row>
        }</SlideInPanel>
    )
}