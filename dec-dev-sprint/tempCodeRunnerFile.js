const getGitHubProfile = async () => {
    const res = await fetch("https://api.github.com/users/KunalJee01");
    const data = await res.json();
    console.log(data.login, "| Public Repos:", data.public_repos);
};

getGitHubProfile();