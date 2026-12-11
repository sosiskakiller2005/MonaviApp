namespace MonaviApi.Models
{
    public class Subcategory
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public int CategoryId { get; set; }
        public ICollection<Service> Services { get; set; }
    }
}
