
function Email(){

    return(
        <div className="email-collection">
              <div className="email-box">
                <h3>See My Projects At Once & leave Here Your E-mail Address</h3>
                <div className="email-input-group">
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="email-input"
                  />
                  <button className="submit-btn">Submit</button>
                </div>
              </div>
            </div>
    )
}

export default Email