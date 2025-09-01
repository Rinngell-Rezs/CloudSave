import { Button, Card } from "react-bootstrap"
import { Col, Row, TextBlock } from "../../../../../utils/style_components"
import React from "react"
import { UserDetails } from "./components"

const dummyUsers = [
    {
        id: '01',
        name: 'Usuario Promedio',
        role: 'Maestro',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4']
    },
    {
        id: '02',
        name: 'Usuario Promedio',
        role: 'Administrador',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5']
    },
    {
        id: '03',
        name: 'Usuario Promedio',
        role: 'Verificador',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
    {
        id: '04',
        name: 'Usuario Promedio',
        role: 'Supervisor',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6', 'e7']
    },
    {
        id: '05',
        name: 'Usuario Promedio',
        role: 'Usuario',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
    {
        id: '06',
        name: 'Usuario Promedio',
        role: 'Usuario',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
    {
        id: '07',
        name: 'Usuario Promedio',
        role: 'Usuario',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
    {
        id: '08',
        name: 'Usuario Promedio',
        role: 'Usuario',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
    {
        id: '09',
        name: 'Usuario Promedio',
        role: 'Usuario',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
    {
        id: '10',
        name: 'Usuario Promedio',
        role: 'Usuario',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
    {
        id: '11',
        name: 'Usuario Promedio',
        role: 'Usuario',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
    {
        id: '12',
        name: 'Usuario Promedio',
        role: 'Usuario',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
    {
        id: '13',
        name: 'Usuario Promedio',
        role: 'Usuario',
        city: 'Mx',
        location: '<<locacion>>',
        area: '<<area>>',
        boss: 'sup-id',
        team: ['e1', 'e2', 'e3', 'e4', 'e5', 'e6']
    },
]

const roleColors = {
    'Maestro': '#C12729',
    'Administrador': '#FF5722',
    'Verificador': '#ECBA09',
    'Supervisor': '#39B543',
    'Usuario': '#4A84EF'
}

export const Users = () => {

    const [details, setDetails] = React.useState(null)

    return (
        <>
            <UserDetails details={details} setDetails={setDetails} />
            <Row style={{
                height: '83vh',
                gridTemplateColumns: '100%',
                gridTemplateRows: 'max-content 1fr',
                overflowY: 'hidden'
            }}>
                <Row style={{ padding: '0 6vw' }}>
                    <Col>
                        <p className="fs-3">Usuarios</p>
                    </Col>
                    <Col width='1fr' />
                    <Col>
                        <Button>
                            <p className="d-inline px-2 fs-4" >+</p>
                            <p className="d-inline fs-5">Crear Usuario</p>
                        </Button>
                    </Col>
                </Row>
                <Row style={{
                    height: '90%',
                    gridTemplateColumns: '1fr 1fr 1fr 1fr',
                    padding: '0 5vw',
                    overflowY: 'scroll'
                }}>
                    {
                        dummyUsers.map(user =>
                            <Card className='border-round fs-5' key={user.id} style={{ margin: '1.5vh 1vw', border: `solid 1px  ${roleColors[user.role]}` }}>
                                <Row role='button' onClick={() => { setDetails(user) }} style={{
                                    height: '100%',
                                    gridTemplateColumns: '1fr',
                                    gridTemplateRows: 'repeat(5, max-content)',
                                    margin: '1vh 1vw',
                                    justifyContent: 'center',
                                }}>
                                    <TextBlock round={true} style={{ justifySelf: 'center', backgroundColor: `${roleColors[user.role]}` }}>
                                        {user.name.split(' ').map(word => word[0]).join('')}
                                    </TextBlock>
                                    <TextBlock style={{ justifySelf: 'center', backgroundColor: '' }}>
                                        {user.name}
                                    </TextBlock>
                                    <hr />
                                    <TextBlock style={{ justifySelf: 'center', backgroundColor: '' }}>
                                        {user.role}
                                    </TextBlock>
                                    <TextBlock style={{ justifySelf: 'center', backgroundColor: '' }}>
                                        {user.location}
                                    </TextBlock>

                                </Row>
                            </Card>
                        )
                    }
                </Row>
            </Row>
        </>
    )
}