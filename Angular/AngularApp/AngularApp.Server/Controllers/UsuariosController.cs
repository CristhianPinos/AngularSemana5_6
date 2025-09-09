using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AngularApp.Server.Data;
using AngularApp.Server.Model;
using Microsoft.AspNetCore.Identity.Data;

namespace AngularApp.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UsuariosController : ControllerBase
    {
        private readonly ServerDbContext _context;

        public UsuariosController(ServerDbContext context)
        {
            _context = context;
        }

        // GET: api/Usuarios
        [HttpGet]
        public async Task<ActionResult<IEnumerable<UsuariosModel>>> GetUsuariosModel()
        {
            return await _context.UsuariosModel.ToListAsync();
        }

        // GET: api/Usuarios/5
        [HttpGet("{id}")]
        public async Task<ActionResult<UsuariosModel>> GetUsuariosModel(int id)
        {
            var usuariosModel = await _context.UsuariosModel.FindAsync(id);

            if (usuariosModel == null)
            {
                return NotFound();
            }

            return usuariosModel;
        }

        // PUT: api/Usuarios/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutUsuariosModel(int id, UsuariosModel usuariosModel)
        {
            if (id != usuariosModel.Id)
            {
                return BadRequest();
            }

            _context.Entry(usuariosModel).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!UsuariosModelExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Usuarios
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<UsuariosModel>> PostUsuariosModel(UsuariosModel usuariosModel)
        {
            _context.UsuariosModel.Add(usuariosModel);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetUsuariosModel", new { id = usuariosModel.Id }, usuariosModel);
        }

        // POST: api/Usuarios/login
        [HttpPost("login")]
        public async Task<ActionResult<UsuariosModel>> Login([FromBody] LoginRequest loginRequest)
        {
            Console.WriteLine($"Login attempt: Email={loginRequest.Email}, Password={loginRequest.Password}");

            var usuario = await _context.UsuariosModel
                .Where(u => u.correo == loginRequest.Email && u.pwd == loginRequest.Password)
                .FirstOrDefaultAsync();

            if (usuario == null)
            {
                Console.WriteLine("Login failed: Credenciales inválidas");
                return Unauthorized(new { message = "Credenciales inválidas" });
            }

            Console.WriteLine($"Login successful: User={usuario.nombre}, Email={usuario.correo}");

            var cookieOptions = new CookieOptions
            {
                HttpOnly = true,
                Secure = false,
                SameSite = SameSiteMode.Lax,
                Expires = DateTime.Now.AddHours(2)
            };

            Response.Cookies.Append("userName", usuario.nombre, cookieOptions);

            Console.WriteLine($"Cookie created: userName={usuario.nombre}");

            return Ok(new
            {
                id = usuario.Id,
                nombre = usuario.nombre,
                correo = usuario.correo
            });
        }

        [HttpGet("verificar-sesion")]
        public IActionResult VerificarSesion()
        {
            var allCookies = Request.Cookies;
            foreach (var cookie in allCookies)
            {
                Console.WriteLine($"Cookie received: {cookie.Key}={cookie.Value}");
            }

            var userName = Request.Cookies["userName"];

            if (string.IsNullOrEmpty(userName))
            {
                Console.WriteLine("Session verification failed: No userName cookie");
                return Unauthorized(new { message = "Sesión no válida" });
            }

            Console.WriteLine($"Session verified: User={userName}");

            var usuario = _context.UsuariosModel
                .FirstOrDefault(u => u.nombre == userName);

            if (usuario == null)
            {
                Console.WriteLine("Session verification failed: User not found in database");
                return Unauthorized(new { message = "Usuario no encontrado" });
            }

            return Ok(new
            {
                id = usuario.Id,
                nombre = usuario.nombre,
                correo = usuario.correo,
                autenticado = true
            });
        }

        [HttpPost("logout")]
        public IActionResult Logout()
        {
            Response.Cookies.Delete("userName");
            return Ok(new { message = "Sesión cerrada" });
        }

        // DELETE: api/Usuarios/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUsuariosModel(int id)
        {
            var usuariosModel = await _context.UsuariosModel.FindAsync(id);

            if (usuariosModel == null)
            {
                return NotFound();
            }

            _context.UsuariosModel.Remove(usuariosModel);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool UsuariosModelExists(int id)
        {
            return _context.UsuariosModel.Any(e => e.Id == id);
        }
    }
}