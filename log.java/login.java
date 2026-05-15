import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;
import javax.servlet.annotation.webservlet;
@WebServlet("/login");
public class login extends HttpServlet{
    protected void doPost(HttpServletRequest req ,HttpServletResponse res) throws IOException,ServletException{
        String user = req.getParameter("user");
        String pass = req.getParameter("pass");
        res.setContentType("text/html");
        PrintWriter out = res.getWriter();
        if("admin".equals(user) && "123".equals(pass)){
            out.println("<h2>login successful</h2>");
        }
        else{
            out.println("<h2>fail</h2>");
        }
    }
}
