# build and push 
steps to build and push component:
    npm run build
    git add -A                                                                            
    git commit -m <message>
    git tag <v0.1.5>
    git push origin master --tags
