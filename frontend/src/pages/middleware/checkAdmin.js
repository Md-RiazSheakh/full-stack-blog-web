import Cookie from 'js-cookie'
import { redirect } from 'react-router-dom'

export function adminCheck(req,res,next) {
    try {
        const token = Cookie.get("token")
        if (!token) {
            return redirect('/admin/login')
        }
    } catch (error) {
        return null;
    }
}