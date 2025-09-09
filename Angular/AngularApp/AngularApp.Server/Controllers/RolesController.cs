using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using AngularApp.Server.Data;
using AngularApp.Server.Model;

namespace AngularApp.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RolesController : ControllerBase
    {
        private readonly ServerDbContext _context;

        public RolesController(ServerDbContext context)
        {
            _context = context;
        }

        // GET: api/Roles
        [HttpGet]
        public async Task<ActionResult<IEnumerable<RolesModel>>> GetRoles()
        {
            return await _context.Roles.ToListAsync();
        }

        // GET: api/Roles/5
        [HttpGet("{id}")]
        public async Task<ActionResult<RolesModel>> GetRolesModel(int id)
        {
            var rolesModel = await _context.Roles.FindAsync(id);

            if (rolesModel == null)
            {
                return NotFound();
            }

            return rolesModel;
        }

        // PUT: api/Roles/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutRolesModel(int id, RolesModel rolesModel)
        {
            if (id != rolesModel.Id)
            {
                return BadRequest();
            }

            _context.Entry(rolesModel).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!RolesModelExists(id))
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

        // POST: api/Roles
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<RolesModel>> PostRolesModel(RolesModel rolesModel)
        {
            _context.Roles.Add(rolesModel);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetRolesModel", new { id = rolesModel.Id }, rolesModel);
        }

        // DELETE: api/Roles/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRolesModel(int id)
        {
            var rolesModel = await _context.Roles.FindAsync(id);
            if (rolesModel == null)
            {
                return NotFound();
            }

            _context.Roles.Remove(rolesModel);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool RolesModelExists(int id)
        {
            return _context.Roles.Any(e => e.Id == id);
        }
    }
}
