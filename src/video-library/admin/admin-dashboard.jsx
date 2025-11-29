import { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

export function AdminDashboard(){

    const [cookies, setCookie, removeCookie] = useCookies(['admin_id']);
    const [videos, setVideos] = useState([{title:null, url:null, description:null, likes:0, dislikes:0, views:0, comments:0, category_id:0}]);
    

    let navigate = useNavigate();

    function LoadVideos(){
        axios.get(`http://localhost:4400/videos`)
        .then(response=>{
            setVideos(response.data);
        })
    }

    useEffect(()=>{
         LoadVideos();
    },[])

    function handleSignout(){
        removeCookie('admin_id');
        navigate('/');
    }

    return(
        <div>
            <header className="d-flex justify-content-between">
                <h2>Admin Dashboard <button className="btn btn-link" onClick={handleSignout}></button> </h2>
            </header>
            <section>
                <Link to="/add-video" className="btn btn-primary bi bi-camera-video"> Add New Video </Link>
                <table className="table table-hover">
                    <thead>
                        <tr>
                            <th>Title</th>
                            <th>Preview</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                          videos.map(video => <tr key={video.title}>
                            <td>{video.title}</td>
                            <td>
                                <iframe src={video.url} width={200} height={100}></iframe>
                            </td>
                            <td>
                                <Link to={`/edit-video/${video.id}`} className="btn btn-warning"> Edit <span className="bi bi-pen-fill"></span> </Link>
                                <Link to={`/delete-video/${video.id}`} className="btn btn-danger mx-2"><span className="bi bi-trash-fill">Delete</span></Link>
                            </td>
                          </tr>)
                        }
                    </tbody>
                </table>
            </section>
        </div>
    )
}