namespace DeepDiveClicker.Server.Services.Interfaces;

public interface ITokenProviderService
{
    public string GenerateToken(string username);
}
