namespace DeepDiveClicker.Server.Classes.Containers;

public record JwtSettings(byte[] Key, string Issuer, string Audience, double DurationInMinutes);
