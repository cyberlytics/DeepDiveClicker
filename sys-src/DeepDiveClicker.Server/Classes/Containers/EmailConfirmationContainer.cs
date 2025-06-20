namespace DeepDiveClicker.Server.Classes.Containers;

public record EmailConfirmationContainer(string Username, string Email, string Token);