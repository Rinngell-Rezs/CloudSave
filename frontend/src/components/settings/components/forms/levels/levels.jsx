import { Button } from "react-bootstrap";
import { Row, Col, Icon, TextBlock } from "../../../../../utils/style_components";
import { LevelDetails } from "./components/leveldetails/leveldetails";
import React from "react"

const demolevels = [
    {
        level: '1',
        name: 'Area Principal',
        members: [
            {
                name: 'Cocina',
                upper_level: 'Restaurante "Palacio"',
                lower_level: null,
            },
            {
                name: 'Barra',
                upper_level: 'Restaurante "Palacio"',
                lower_level: null,
            },
            {
                name: 'Almacen',
                upper_level: 'Restaurante "Palacio"',
                lower_level: null,
            },
            {
                name: 'Tienda "Vista al mar"',
                upper_level: 'Sala principal',
                lower_level: null,
            },
        ],
    },
    {
        level: '2',
        name: 'Establecimiento',
        members: [],
    }
]
export const Levels = () => {
    const [details, setDetails] = React.useState(false)

    return (
        <Row style={{ width: '100%', height: '100%', gridTemplateColumns: '100%', gridTemplateRows: 'max-content 1fr', padding: '5vw' }}>
            <Row style={{ padding: '0 5vw' }}>
                <Col>
                    <p className="fs-3">Niveles</p>
                </Col>
                <Col width='1fr' />
                <Col>
                    <Button>
                        <p className="d-inline px-2 fs-4" >+</p>
                        <p className="d-inline fs-5">Agregar nivel</p>
                    </Button>
                </Col>
            </Row>
            <Col style={{ width: '100%', height: 'max-content', padding: '0 5vw' }}>
                {
                    demolevels.map(level => (
                        <Row role='button'
                            onClick={() => setDetails(level)}
                            key={JSON.stringify(level)}
                            width='100%'
                            className='border border-round px-3 py-2 my-2'>
                            <TextBlock width='max-content'>
                                {`Nivel ${level.level} - ${level.name}`}
                            </TextBlock>
                            <div width='1fr' />
                            <Icon width='max-content'>arrow_right</Icon>
                        </Row>
                    ))
                }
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
            <LevelDetails details={details} setDetails={setDetails} />
        </Row>
    )
}