import { Button } from "react-bootstrap"
import { Col, Row, Icon, TextBlock, VerticalLine } from "../../../../../utils/style_components"
import React from "react"
import { PaymentDetails, PlanDetails, ProfilesDetails } from "./components"

export const Suscription = () => {
    const [planDetails, setPlanDetails] = React.useState(false)
    const [profilesDetails, setProfilesDetails] = React.useState(false)
    const [paymentDetails, setPaymentDetails] = React.useState(false)

    return (
        <Row style={{ width: '100%', alignSelf: 'start', gridTemplateColumns: '100%', padding: '0 5vw' }}>
            <Row>
                <Col>
                    <p className="fs-3">Informacion del plan</p>
                </Col>
                <Col width='1fr' />
                <Col />
            </Row>
            <Row className='border border-round' style={{ height: 'max-content' }}>
                <Col width='1fr'>
                    <TextBlock style={{ color: '#ecba09', padding: '1vh 1vw' }}>
                        <Icon>crown</Icon>
                        Plan {' xxxx'}
                    </TextBlock>
                </Col>
                <VerticalLine width='max-content' />
                <Col as={Row} width='1fr' style={{ gridTemplateColumns: '100%' }}>
                    <TextBlock role='button' onClick={() => setPlanDetails(true)}>
                        <span width='max-content'>Cambiar plan</span>
                        <div width='1fr' />
                        <Icon width='max-content' className="fs-6">arrow_forward_ios</Icon>
                    </TextBlock>
                    <hr style={{ border: 'solid 1px #0000004d', margin: '0' }} />
                    <TextBlock role='button' onClick={() => setProfilesDetails(true)}>
                        <span width='max-content'>Editar perfiles</span>
                        <div width='1fr' />
                        <Icon width='max-content' className="fs-6">arrow_forward_ios</Icon>
                    </TextBlock>
                </Col>
            </Row>
            <TextBlock className='fs-2' style={{ justifyContent: 'start', color: '#0000008d' }}>
                Informacion del plan
            </TextBlock>
            <div className="m-4" />
            <TextBlock className='fs-5'>
                <span width='max-content'>Proxima fecha de pago: </span>
                <div width='1fr' />
                <span width='max-content'>{`${'xx'} de mes de ${'xx'}`}</span>
            </TextBlock>
            <Row className='border border-round'>
                <TextBlock className='px-3' width='1fr' style={{ justifyContent: 'start' }}>
                    <Icon>credit_card</Icon>
                    {`${'**** **** **** 1234'}`}
                </TextBlock>
                <VerticalLine width='max-content' />
                <TextBlock className='px-3' role='button' width='1fr' onClick={() => setPaymentDetails(true)}>
                    <span width='max-content'>Administrar la forma de pago</span>
                    <div width='1fr' />
                    <Icon width='max-content' className="fs-6">arrow_forward_ios</Icon>
                </TextBlock>
            </Row>
            <PaymentDetails details={paymentDetails} setDetails={setPaymentDetails} />
            <PlanDetails details={planDetails} setDetails={setPlanDetails} />
            <ProfilesDetails details={profilesDetails} setDetails={setProfilesDetails} />
        </Row>
    )
}