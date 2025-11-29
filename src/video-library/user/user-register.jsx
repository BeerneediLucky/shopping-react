
import { Link } from "react-router-dom";
import { useFormik } from "formik";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
export function UserRegister() {
    const navigate = useNavigate();
    const [userMsg, setUserMsg] = useState('');
    const [userClass, setUserClass] = useState('');
    const formik = useFormik({
        initialValues: {
            user_id: '',
            user_name: '',
            password: '',
            mobile: ''
        },
        onSubmit:(user)=> {
            axios.post('http://localhost:4400/users', user);
            alert("User Registered Successfully");
            navigate("/user-login");
        }
    })

    function VerifyUser(e){
        axios.get('http://localhost:4400/users')
        .then(response=>{
           for(var user of response.data){
                if(user.user_id === e.target.value){
                    setUserMsg('User Id already exists');
                    setUserClass('text-danger');
                    break;
                } else {
                    setUserMsg('User Id available');
                    setUserClass('text-success');
                }
            }
        })
    }


    return (
        <div>
            <h2>User Register</h2>
            <form onSubmit={formik.handleSubmit}>
                <dl>
                    <dt>User Id</dt>
                    <dd><input type="text" onKeyUp={VerifyUser} name="user_id" onChange={formik.handleChange}  className="form-control"/></dd>
                    <dd className={userClass}>{userMsg}</dd>
                    <dt>User Name</dt>
                    <dd><input type="text" name="user_name" onChange={formik.handleChange}  className="form-control"/></dd>
                    <dt>Password</dt>
                    <dd><input type="password" name="password" onChange={formik.handleChange} className="form-control"/></dd>
                    <dt>Mobile</dt>
                    <dd><input type="text" name="mobile" onChange={formik.handleChange} className="form-control"/></dd>
                </dl>   
                <button type="submit" className="btn btn-primary"> Register </button>
                <Link to="/user-login" className="btn btn-link mx-2">Have Account?</Link>
            </form>
        </div>
    );
}