function Modals({ member, handleClose, handleChange }) {
  return (
    (member &&
      <dialog open>
        <article>
          <header>
            <button
              aria-label="close"
              rel="prev"
              onClick={handleClose}
              style={{
                backgroundColor: "red",
                color: "black",
                border: "none",
                padding: "20px 20px",
                borderRadius: "4px",
                cursor: "pointer",
                height: "2.4rem",
                width: "2.4rem",
              }}
            ></button>
          </header>
          <hgroup>
            <div style={{
              display: "flex",
              gap: "1rem",
            }}>
              <img style={{ height: `260px` }} src={`images/${member.slug}.svg`} alt={member.name} />
              <hgroup>
                <h1>{member.name}</h1>
                <p style={{ color: `red`, height: `300px` }}>{member.bio}</p>
              </hgroup>
            </div>
          </hgroup>
          <footer style={{display: "flex", justifyContent: "space-between", gap: "1rem"}}>
            <a href="#" role="button"
              onClick={() => { handleChange(Number(member.id) - 1) }}
            >Prev</a>
            <a href="#" role="button"
              onClick={() => { handleChange(Number(member.id) + 1) }}
            >Next</a>
          </footer>
        </article>
      </dialog>
    )
  )
}

export default Modals;