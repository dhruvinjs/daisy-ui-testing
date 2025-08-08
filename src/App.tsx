import confetti from "canvas-confetti";
function App() {

  return (
    <>
    <div className="flex flex-col">
      <NavBar/>
      <div className="flex justify-center items-center">
      <Card/>
      </div>
    </div>
    </>
  )
}

export default App


export const Card=()=>{
   const handleConfetti = () => {
    confetti({
      particleCount: 500,
      spread: 500,
      origin: { y: 0.4 }
    });
  };
  return(
    <div className="card bg-primary text-primary-content w-96">
  <div className="card-body">
    <h2 className="card-title ">testing in deployment!</h2>
    <p className='text-xl '>If you are reading on internet Congrats You have successfully deployed an react-app with swc and dasiy-ui
      Now bye bye html-css
    </p>
    <div className="card-actions justify-center">
      <button className="btn" onClick={handleConfetti}>hooray</button>
    </div>
  </div>
</div>
  )
}

export const NavBar=()=>{
   

  return(
    <>
    <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h7" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a>Homepage</a></li>
        <li><a>Portfolio</a></li>
        <li><a>About</a></li>
      </ul>
    </div>
  </div>
  <div className="navbar-center">
    <a className="btn btn-ghost text-xl">dhruvinJs</a>
  </div>
  <div className="navbar-end">
    <button className="btn btn-ghost btn-circle">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /> </svg>
    </button>
    <button className="btn btn-ghost btn-circle">
      <div className="indicator">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /> </svg>
        <span className="badge badge-xs badge-primary indicator-item"></span>
      </div>
    </button>
  </div>
</div>
</>
        )
}