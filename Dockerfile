FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /app
COPY src/Nooba.Api/Nooba.Api.csproj src/Nooba.Api/
RUN dotnet restore src/Nooba.Api/Nooba.Api.csproj
COPY src/Nooba.Api/ src/Nooba.Api/
RUN dotnet publish src/Nooba.Api/Nooba.Api.csproj -c Release -o /out

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
COPY --from=build /out .
ENV ASPNETCORE_URLS=http://+:8080
EXPOSE 8080
ENTRYPOINT ["dotnet", "Nooba.Api.dll"]
