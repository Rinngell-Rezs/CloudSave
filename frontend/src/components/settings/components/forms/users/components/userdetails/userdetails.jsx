import { Button, Card } from "react-bootstrap"
import { Col, Row, Icon, SlideInPanel, TextBlock, VerticalLine } from "../../../../../../../utils/style_components"

const roleColors = {
    'Maestro': '#C12729',
    'Administrador': '#FF5722',
    'Verificador': '#ECBA09',
    'Supervisor': '#39B543',
    'Usuario': '#4A84EF'
}

export const UserDetails = ({ details, setDetails }) => {
    return (
        <SlideInPanel data={details} style={{ left: '31rem' }}>
            {details &&
                <Row width="100%" style={{ gridTemplateColumns: '100%' }}>
                    <Col id="breadcrumbs">
                        <Row className='w-100'>
                            <Col width="max-content">
                                <Button onClick={() => setDetails(false)} className="border-0 bg-transparent text-black">
                                    <TextBlock>
                                        <p className="fw-bold d-inline fs-2">&lt;</p>
                                        <p className="fw-bold d-inline fs-3 px-3">Usuarios</p>
                                    </TextBlock>
                                </Button>
                            </Col>
                            <Col width="1fr" />
                        </Row>
                    </Col>
                    <Col id="name" className='my-5'>
                        <Row>
                            <Col width='max-content'>
                                <p className="fs-3">{details.name}</p>
                            </Col>
                            <Col width='1fr' />
                            <Col width="max-content">
                                <TextBlock>
                                    <Button onClick={() => console.log("edit")} className="border-0 bg-transparent text-black">
                                        <Icon>edit</Icon>
                                    </Button>
                                </TextBlock>
                            </Col>
                        </Row>
                    </Col>
                    <Col id='role-area'>
                        <Card as={Row} className="border-round">
                            <Col as={Row} width='max-content'>
                                <Col>
                                    <TextBlock round={true} style={{
                                        justifySelf: 'center',
                                        backgroundColor: `${roleColors[details.role]}`
                                    }}>
                                        {details.name.split(' ').map(word => word[0]).join('')}
                                    </TextBlock>
                                </Col>
                                <Col>
                                    <p>{details.name}</p>
                                    <p>{details.role}</p>
                                </Col>
                            </Col>
                            <VerticalLine width='max-content' />
                            <Col as={Row} style={{ gridTemplateColumns: '100%' }} width='1fr'>
                                <Col>
                                    <p>Ciudad: {details.city}</p>
                                </Col>
                                <hr />
                                <Col>
                                    <p>Ubicacion y Area: {details.location}, {details.area}</p>
                                </Col>
                            </Col>
                        </Card>
                    </Col>
                    <Col id='subtitle' style={{ justifyContent: 'left' }}>
                        <p className="fs-5">
                            Organigrama
                        </p>
                    </Col>
                    <hr />
                    <Col id='leader'>
                        <Card as={Row} className="border-round">
                            <Col width='6vw'><p>Lider directo</p></Col>
                            <VerticalLine width='max-content' />
                            <Col as={Row} width='1fr' style={{ gridTemplateColumns: 'repeat(4, 1fr)', minHeight: '9vh' }}>
                                <Card as={Row} className="border-round m-1">
                                    <Col as={Row} width='max-content'>
                                        <Col>
                                            <TextBlock round={true} style={{
                                                justifySelf: 'center',
                                                backgroundColor: `${roleColors[details?.role]}`
                                            }}>
                                                {details.name.split(' ').map(word => word[0]).join('')}
                                            </TextBlock>
                                        </Col>
                                        <Col>
                                            <p>{details.name}</p>
                                            <p>{details.role}</p>
                                        </Col>
                                    </Col>
                                </Card>
                            </Col>
                        </Card>
                    </Col>
                    <Col id='team'>
                        <Card as={Row} className="border-round">
                            <Col width='6vw'><p>Equipo</p></Col>
                            <VerticalLine width='max-content' />
                            <Col as={Row} width='1fr' style={{ gridTemplateColumns: 'repeat(4, 1fr)', minHeight: '9vh' }}>
                                {
                                    details.team.map(member =>
                                        <Card as={Row} className="border-round m-1">
                                            <Col as={Row} width='max-content'>
                                                <Col>
                                                    <TextBlock round={true} style={{
                                                        justifySelf: 'center',
                                                        backgroundColor: `${roleColors[details.role]}`
                                                    }}>
                                                        {details.name.split(' ').map(word => word[0]).join('')}
                                                    </TextBlock>
                                                </Col>
                                                <Col>
                                                    <p>{details.name}</p>
                                                    <p>{details.role}</p>
                                                </Col>
                                            </Col>
                                        </Card>
                                    )
                                }
                            </Col>
                        </Card>
                    </Col>
                </Row>
            }
        </SlideInPanel>
    )
}