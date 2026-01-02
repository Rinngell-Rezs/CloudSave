import './App.css';
import { SiteNavbar, Login, MainView } from "./components";
import { useAuth, ContentManager } from "./hooks";
import { Main, CSSReset } from './utils/style_components';
import { Device } from './utils/device';


const App = () => {
  const auth = useAuth();
  const isMobile = Device();

  return (
    <Main.Wrapper className={`${auth.token ? "" : "login-screen"}`}>
      <CSSReset isMobile={isMobile} />{
        ![null, "null"].includes(auth.token) ?
          <>
            <ContentManager>
              <Main.Header>
                <SiteNavbar isMobile={isMobile} />
              </Main.Header>
              <Main.Content className='flex-fill'>
                <MainView isMobile={isMobile} />
                <div className='p-5' />
              </Main.Content>
              <Main.Footer>
              </Main.Footer>
            </ContentManager>
          </> :
          <div className='d-flex align-middle bg-transparent'>
            <Login isMobile={isMobile} />
          </div>
      }
      <link href="https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Roboto:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet" />
      <script src="https://unpkg.com/react/umd/react.production.min.js"></script>
      <script src="https://unpkg.com/react-dom/umd/react-dom.production.min.js"></script>
      <script src="https://unpkg.com/prop-types/prop-types.min.js"></script>
    </Main.Wrapper>
  );
}

export default App;
