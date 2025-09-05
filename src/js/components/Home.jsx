import { useState } from "react";


function Home(){
	const [lightColor , setLightColor] = useState('apagado')
	
	return(
		<div className="d-flex align-items-center justify-content-center vh-100">
			<div>
				<div className="d-flex justify-content-center w-100">
					<div className="bg-dark line-light"></div>
				</div>
				<div className="bg-dark rounded-1">
					<div>
						<button className={`btn-size btn btn-danger rounded-circle mx-3 my-3 ${lightColor === 'red' ? 'iluminate': ''}`} onClick={()=>{
						setLightColor('red')
					}}></button>
					</div>
					<div>
						<button className={`btn-size  btn btn-success rounded-circle mx-3 my-3 ${lightColor === 'green' ? 'iluminate': ''}`} onClick={()=>{
						setLightColor('green')
						}}></button></div>
					<div>
						<button className={`btn-size btn btn-warning rounded-circle mx-3 my-3 ${lightColor === 'yellow' ? 'iluminate' : ''}`} onClick={()=>{
						setLightColor('yellow')
					}}></button>
					</div>
				</div>
			</div>
			{/*<div>
				<h1>{lightColor}</h1>
			</div>*/}
		</div>
	)
}

export default Home;