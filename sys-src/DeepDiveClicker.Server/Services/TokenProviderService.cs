namespace DeepDiveClicker.Server.Services;

using DeepDiveClicker.Server.Services.Interfaces;

using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using Microsoft.IdentityModel.Tokens;
using DeepDiveClicker.Server.Classes.Containers;

public class TokenProviderService(JwtSettings configuration) : ITokenProviderService
{
    public string GenerateToken(string username)
    {
        Claim[] claims =
        [
            new Claim(ClaimTypes.Name, username),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        ];
        SymmetricSecurityKey key = new (configuration.Key);
        SigningCredentials creds = new (key, SecurityAlgorithms.HmacSha256);

        JwtSecurityToken token = new (
            issuer: configuration.Issuer,
            audience: configuration.Audience,
            claims: claims,
            expires: DateTime.Now.AddMinutes(configuration.DurationInMinutes),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
