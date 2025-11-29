import { Link } from "react-router-dom"; 


export function UserLogin() {
    return (
        <div>
            <h2>User Login</h2>
            <form>
                <dl>
                    <dt>User Id</dt>
                    <dd><input type="text" className="form-control"/></dd>
                    <dt>Password</dt>
                    <dd><input type="password" className="form-control"/></dd>
                </dl>   
                <button className="btn btn-warning"> Login </button>
                <Link to="/" className="btn btn-danger">Cancel</Link>
            </form>
            <div className="mt-4">
                <Link to="/user-register"> New User ? </Link>
            </div>
        </div>
    );
}