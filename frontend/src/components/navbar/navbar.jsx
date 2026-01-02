import { UserBanner } from './components';
import { useContentManager } from '../../hooks';
import { Row, Icon, TextBlock } from '../../utils/style_components';


const SiteNavbar = () => {
  const { content, setContent } = useContentManager();
  return (
    <>
      <Row style={{
        paddingLeft: "5vw",
        paddingRight: "5vw",
        paddingTop: "1vw",
        paddingBottom: "1vw",
      }}>

        <TextBlock width='max-content' style={{ fontSize: "2.5vw" }} className="App-logo " alt="logo">
          <p className="my-0" width='max-content'><Icon style={{ fontSize: "150%", }}>cloud_download</Icon></p>
          <div width='max-content'>CloudSave</div>
        </TextBlock>
        <Row className="mx-5 h-100" width="1fr">
          <TextBlock width="1fr" role='button' className='h-75' onClick={() => setContent('My Files')} style={{
            color: content === 'My Files' ? '#177cffd6' : '#000',
            fontWeight: content === 'My Files' ? 'bold' : 'normal',
            border: content === 'My Files' ? '1px solid #177cffd6' : 'none',
            borderRadius: '6px',
            boxShadow: content === 'My Files' ? '0px 0px 8px 0px #177cff66' : 'none',
            padding: '2px 6px',
          }}>Mis Archivos</TextBlock>
          <TextBlock width="1fr" role='button' className='h-75' onClick={() => setContent('Shared with me')} style={{
            color: content === 'Shared with me' ? '#177cffd6' : '#000',
            fontWeight: content === 'Shared with me' ? 'bold' : 'normal',
            border: content === 'Shared with me' ? '1px solid #177cffd6' : 'none',
            borderRadius: '6px',
            boxShadow: content === 'Shared with me' ? '0px 0px 8px 0px #177cff66' : 'none',
            padding: '2px 6px',
          }}>Compartidos Conmigo</TextBlock>
          <TextBlock width="1fr" role='button' className='h-75' onClick={() => setContent('upload')} style={{
            color: content === 'upload' ? '#177cffd6' : '#000',
            fontWeight: content === 'upload' ? 'bold' : 'normal',
            border: content === 'upload' ? '1px solid #177cffd6' : 'none',
            borderRadius: '6px',
            boxShadow: content === 'upload' ? '0px 0px 8px 0px #177cff66' : 'none',
            padding: '2px 6px',
          }}>Subir Archivo</TextBlock>
        </Row>
        <Row width="max-content" style={{ justifyContent: 'right' }}>
        </Row>
        <UserBanner width="max-content" />
      </Row >
    </>
  )
}

export { SiteNavbar };
