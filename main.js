function grade(x){
    if (x >= 70){
        console.log( "Grade: A" )
    } else if(x >= 60){
        console.log( "Grade: B" )
    } else if(x >= 50){
        console.log( "Grade: C" )
    } else if(x >= 45) {
        console.log( "Grade: D" )
    } else if (x < 45) {
        console.log( "Grade: F" )
    }
}

function display(x){
    x.array.forEach(element => {
        console.log(`${x.name} scored ${x.score} and has ${grade(x.score)}`)
    });
}

function class_average(x){
    let total = 0;

    for (const element of x) {
    total += x.score;
    }

    avg = total / length(x)
    
    console.log(`The class average is ${avg}`)
}


function highest_score(x){
    highest = Math.max(x.map(element => x.score))

    console.log(`The Highest Grade is ${highest}`)
}