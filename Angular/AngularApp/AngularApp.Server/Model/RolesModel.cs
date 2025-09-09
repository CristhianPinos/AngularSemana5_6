namespace AngularApp.Server.Model
{
    public class RolesModel
    {
        public int Id { get; set; }
        public string Nombre { get; set; }
        public string Descripcion { get; set; }
        public int Nivel { get; set; }
        public bool Activo { get; set; }
    }
}
