import axios from "axios";
import { useFormik } from "formik";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";


export function AdminLogin() {

    // remove unused destructured variable to clear linter warning
    const [cookies, setCookie] = useCookies(['admin_id']);

    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            admin_id: '',
            password: '',
        },
        onSubmit: async (values) => {
            console.log("Submitting admin login:", values);
            try {
                // try localhost and 127.0.0.1 to avoid DNS issues
                const urls = ['http://localhost:4400/admin', 'http://127.0.0.1:4400/admin'];
                let response = null;
                for (const url of urls) {
                    try {
                        response = await axios.get(url, { timeout: 5000 });
                        break;
                    } catch (err) {
                        console.warn('request to', url, 'failed:', err?.message || err);
                    }
                }

                if (!response) {
                    throw new Error('Unable to reach JSON server. Start it with `npm run api` or `npx json-server --watch db.json --port 4400`.');
                }

                const admins = Array.isArray(response.data) ? response.data : [];
                const result = admins.find(item => item.admin_id === values.admin_id);

                if (!result) {
                    alert("Invalid Admin Credentials");
                    return;
                }
                if (result.password !== values.password) {
                    alert("Invalid Password");
                    return;
                }

                setCookie('admin_id', values.admin_id, { path: '/' });
                navigate("/admin-dashboard");
            } catch (err) {
                console.error("admin fetch error:", err);
                alert("Server error while logging in — ensure json-server is running at port 4400.");
            }
        }
    });

    return (
        <div>
            <form onSubmit={formik.handleSubmit}>
                <h3> Admin Login</h3>
                <dl>
                    <dt>Admin Id</dt>
                    <dd>
                        <input
                            name="admin_id"
                            onChange={formik.handleChange}
                            value={formik.values.admin_id}
                            type="text"
                            className="form-control"
                        />
                    </dd>
                    <dt>Password</dt>
                    <dd>
                        <input
                            name="password"
                            onChange={formik.handleChange}
                            value={formik.values.password}
                            type="password"
                            className="form-control"
                        />
                    </dd>
                </dl>
                <button className="btn btn-primary" type="submit"> Login </button>
            </form>
        </div>
    )
}
