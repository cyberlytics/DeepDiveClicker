namespace DeepdiveClicker.Tests.Tests;

using DeepDiveClicker.Server.Controllers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Net;

public class ScoreControllerTests : TestClassBase
{

    protected ScoreController controller;

    protected override void InitServices()
    {
        base.InitServices();
        this.controller = new(this.context);
    }

    [Fact]
    public void SetScore_Should_Return_Ok_When_User_Exists()
    {
        InitServices();
        var result = this.controller.SetScore("a", 10);
        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal((int)HttpStatusCode.OK, statusResult.StatusCode);
        var user = this.context.Users.First(x => x.Name == "a");
        Assert.Equal(10, user.Score);
    }

    [Fact]
    public void SetScore_Should_Return_NotFound_When_User_Does_Not_Exist()
    {
        InitServices();
        var result = this.controller.SetScore("x", 10);
        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal(StatusCodes.Status404NotFound, statusResult.StatusCode);
    }
}
