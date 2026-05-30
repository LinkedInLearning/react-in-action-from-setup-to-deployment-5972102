import ToggleTheme from "./ToggleTheme";

function Nav({ casting, onChoice }) {
  return (
    <nav className="container">
      <ul>
        <li><a href="#"><img style={{ height: '50px' }} src="images/charmaine.svg" alt="ceva alt text" /></a></li>
        <li><strong>ceva teste de React</strong></li>
      </ul>
      <ul>
        <li><ToggleTheme /></li>
        <li>
          <details className="dropdown">
            <summary>Cast</summary>
            <ul dir="rtl">
              {
                // asta e varianta cu RETURN statement, dar poate fi si fara, daca nu avem nevoie de altceva in afara de return
                /* {casting.map(member => {
                  return (
                    <li key={member.id}>
                      <a href="#" onClick={() => { onChoice(member) }}>{member.name}</a>
                    </li>
                  )
                })} */

                // asta e varianta fara RETURN dar folosesc parantezele pe post de RETURN statement
                casting.map(member => (
                  <li key={member.id}>
                    <a href="#" onClick={() => { onChoice(member) }}>{member.name}</a>
                  </li>
                ))
              }
            </ul>
          </details>
        </li>
      </ul>
    </nav>
  )
}

export default Nav;