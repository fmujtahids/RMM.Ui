function AdditionalInfo() {
  return (
    <>
      <div className="row mt-4 g-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center p-4">
              <i className="bi bi-shield-check display-6 text-primary"></i>

              <h5 className="fw-bold mt-3">Quality Ingredients</h5>

              <p className="text-muted mb-0">
                Prepared using fresh and quality ingredients.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center p-4">
              <i className="bi bi-check-circle display-6 text-success"></i>

              <h5 className="fw-bold mt-3">Available</h5>

              <p className="text-muted mb-0">
                This item is currently available on the menu.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body text-center p-4">
              <i className="bi bi-shop display-6 text-primary"></i>

              <h5 className="fw-bold mt-3">Restaurant Menu</h5>

              <p className="text-muted mb-0">
                Part of the restaurant's current menu collection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdditionalInfo;
