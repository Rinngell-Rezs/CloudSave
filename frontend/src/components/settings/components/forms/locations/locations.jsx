import React from 'react';
import { Row, Icon, Col, TextBlock } from '../../../../../utils/style_components';
import { Button } from 'react-bootstrap';

const demoLocations = [
    {
        name: '',
        country: '',
        state: '',
        type: '',
        street: '',
        ext_num: '',
        zipcode: '',
        city: '',
        sections: []

    }
]

export const Locations = () => {
    const [details, setDetails] = React.useState(false)

    return (
        <Row style={{ width: '100%', height: '100%', gridTemplateColumns: '100%', gridTemplateRows: 'max-content 1fr', padding: '5vw' }}>
            <Row style={{ padding: '0 5vw' }}>
                <Col>
                    <p className="fs-3">Locaciones</p>
                </Col>
                <Col width='1fr' />
                <Col>
                    <Button>
                        <Icon className="d-inline px-2 fs-4" >add</Icon>
                        <p className="d-inline fs-5">Agregar ubicacion</p>
                    </Button>
                </Col>
            </Row>
            <Col as={Row} style={{ width: '100%', height: 'max-content', padding: '0 5vw', gridTemplateColumns: 'repeat(4, 1fr)' }}>

                <Row role='button'
                    onClick={() => setDetails(true)}
                    width='100%'
                    className='border-round px-3 py-2 my-2'
                    style={{ color: '#4A84EF', border: 'solid #4A84EF 1px' }}>
                    <Icon>add</Icon>
                    <TextBlock>Agregar ubicacion</TextBlock>
                    <div width='1fr' />
                </Row>
            </Col>
            <div details={details} setDetails={setDetails} />
        </Row>
    )
}