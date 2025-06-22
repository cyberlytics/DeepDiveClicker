namespace DeepdiveClicker.Tests.Tests;

using DeepDiveClicker.Server.Classes.Containers;
using DeepDiveClicker.Server.Controllers;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using System.Net;

public class ScoreControllerTests : TestClassBase
{

    protected readonly ScoreController controller;
    public ScoreControllerTests() : base()
    {
        this.controller = new(this.context);
    }

    [Fact]
    public void IncreaseScore_Should_Return_Ok_When_User_Exists()
    {
        long initScore = this.context.Users.First(x => x.Name == "a").Score;
        var result = this.controller.IncreaseScore("a", 10);
        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal((int)HttpStatusCode.OK, statusResult.StatusCode);
        var user = this.context.Users.First(x => x.Name == "a");
        Assert.Equal(initScore + 10, user.Score);
    }

    [Fact]
    public void IncreaseScore_Should_Return_NotFound_When_User_Does_Not_Exist()
    {
        var result = this.controller.IncreaseScore("x", 10);
        var statusResult = Assert.IsType<StatusCodeResult>(result);
        Assert.Equal(StatusCodes.Status404NotFound, statusResult.StatusCode);
    }
}
