var grade = +prompt("enter your grade");
 if (grade > 50) {
        if (grade > 60) {
            if (grade > 70) {
                if (grade > 80) {
                    console.log("A");
                } else {
                    console.log("B");
                }
            } else {
                console.log("C");
            }
        } else {
            console.log("D");
        }
    } else {
        console.log("F");
    }